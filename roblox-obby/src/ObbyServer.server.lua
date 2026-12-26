--[[
	Rainbow Obby - server script
	Put this Script in ServerScriptService.

	When the game starts it builds the whole course from code:
	10 rainbow stages, checkpoints, coins, lava, vanishing floors,
	a truss climb, a spinning lava bar and a gold trophy at the end.
	It also saves each player's Stage, Coins and Wins.

	Easy things to change are in SETTINGS just below.
]]

-- SETTINGS ------------------------------------------------------------
local GAME_NAME = "RAINBOW OBBY"
local STAGES = 10            -- number of checkpoints (keep 10 unless you add stages to the layout)
local RESPAWN_TIME = 1.5     -- seconds before you come back after dying
local COIN_RESPAWN = 15      -- seconds before a collected coin comes back
local VANISH_DELAY = 0.6     -- seconds a vanishing floor waits before it disappears
local VANISH_BACK = 2.5      -- seconds before it comes back
local SPIN_SPEED = 1.8       -- how fast the lava bar spins (radians per second)
local SAVE_KEY = "RainbowObby_v1"
------------------------------------------------------------------------

local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local Lighting = game:GetService("Lighting")

Players.RespawnTime = RESPAWN_TIME
Lighting.ClockTime = 14

-- The client script listens to this to show "Checkpoint!" messages
local notifyEvent = Instance.new("RemoteEvent")
notifyEvent.Name = "ObbyNotify"
notifyEvent.Parent = ReplicatedStorage

-- LAYOUT START (plain Lua: only numbers and tables, so it can be tested outside Roblox)
local COLORS = {
	{255, 89, 94},   -- 1 red
	{255, 146, 76},  -- 2 orange
	{255, 202, 58},  -- 3 yellow
	{138, 201, 38},  -- 4 green
	{38, 190, 160},  -- 5 teal
	{25, 130, 196},  -- 6 blue
	{106, 76, 200},  -- 7 indigo
	{170, 80, 220},  -- 8 violet
	{240, 100, 180}, -- 9 pink
	{255, 190, 40},  -- 10 gold
}

local function buildLayout()
	local parts = {}
	local farX, topY = 0, 10 -- far edge (x) and top surface (y) of the last path piece

	-- a piece of the path: starts "gap" studs after the last piece, top raised by "rise"
	local function path(kind, sx, sy, sz, gap, rise, z, stage)
		local top = topY + rise
		local p = {
			kind = kind, path = true, stage = stage,
			x = farX + gap + sx / 2, y = top - sy / 2, z = z or 0,
			sx = sx, sy = sy, sz = sz, top = top, gap = gap, rise = rise,
		}
		parts[#parts + 1] = p
		farX = farX + gap + sx
		topY = top
		return p
	end

	-- a decoration or hazard that does not move the path forward
	local function deco(kind, x, y, z, sx, sy, sz, stage)
		local p = {kind = kind, path = false, stage = stage, x = x, y = y, z = z, sx = sx, sy = sy, sz = sz}
		parts[#parts + 1] = p
		return p
	end

	local function coinOn(p)
		deco("coin", p.x, p.top + 3, p.z, 0.6, 3, 3, p.stage)
	end

	local function checkpoint(n)
		local p = path("checkpoint", 10, 2, 10, 4, 0, 0, n)
		return p
	end

	path("start", 24, 2, 24, 0, 0, 0, 0)

	-- Stage 1: big easy jumps
	for i = 1, 3 do
		local p = path("platform", 8, 2, 8, 4, (i == 1) and 0 or 1, 0, 1)
		if i == 2 then coinOn(p) end
	end
	checkpoint(1)

	-- Stage 2: zig-zag
	for i = 1, 4 do
		local p = path("platform", 6, 2, 6, 4, 1, (i % 2 == 0) and 1.5 or -1.5, 2)
		if i == 3 then coinOn(p) end
	end
	checkpoint(2)

	-- Stage 3: small blocks
	for i = 1, 5 do
		local p = path("platform", 4, 2, 4, 4, (i % 2 == 0) and 1 or 0, 0, 3)
		if i == 3 then coinOn(p) end
	end
	checkpoint(3)

	-- Stage 4: lava strips on a long walkway (jump over them)
	local walk = path("platform", 44, 1, 10, 4, 0, 0, 4)
	local left = walk.x - walk.sx / 2
	for _, offset in ipairs({10, 22, 34}) do
		deco("lava", left + offset, walk.top + 0.5, 0, 3, 1, 10, 4)
	end
	deco("coin", left + 16, walk.top + 3, 0, 0.6, 3, 3, 4)
	deco("coin", left + 28, walk.top + 3, 0, 0.6, 3, 3, 4)
	checkpoint(4)

	-- Stage 5: vanishing floors
	for i = 1, 5 do
		local p = path("vanish", 6, 1.5, 6, 4, (i % 2 == 0) and 0.5 or 0, 0, 5)
		if i == 3 then coinOn(p) end
	end
	checkpoint(5)

	-- Stage 6: truss climb
	path("platform", 10, 2, 10, 4, 0, 0, 6)
	deco("truss", farX + 1, topY + 9, 0, 2, 18, 2, 6) -- 18 studs tall, top is level with the next platform
	local top6 = path("platform", 10, 2, 10, 2, 18, 0, 6)
	coinOn(top6)
	checkpoint(6)

	-- Stage 7: narrow beams
	for i = 1, 3 do
		local p = path("platform", 14, 1, 2, 3, 0, 0, 7)
		if i == 2 then coinOn(p) end
	end
	checkpoint(7)

	-- Stage 8: spinning lava bar (jump over it)
	local spin = path("platform", 24, 2, 24, 4, 0, 0, 8)
	deco("spinner", spin.x, spin.top + 1.2, spin.z, 30, 1, 1.2, 8)
	checkpoint(8)

	-- Stage 9: small vanishing floors
	for i = 1, 5 do
		local p = path("vanish", 5, 1.5, 5, 4, 0.5, (i % 2 == 0) and 1 or -1, 9)
		if i == 4 then coinOn(p) end
	end
	checkpoint(9)

	-- Stage 10: long jumps, then one more lava walkway
	for i = 1, 3 do
		local p = path("platform", 5, 2, 5, 5, 0, 0, 10)
		if i == 2 then coinOn(p) end
	end
	local walk2 = path("platform", 30, 1, 10, 4, 0, 0, 10)
	local left2 = walk2.x - walk2.sx / 2
	deco("lava", left2 + 10, walk2.top + 0.5, 0, 3, 1, 10, 10)
	deco("lava", left2 + 20, walk2.top + 0.5, 0, 3, 1, 10, 10)
	checkpoint(10)

	-- Finish
	local finish = path("finish", 16, 2, 16, 4, 1, 0, 10)
	deco("trophy", finish.x, finish.top, finish.z, 2, 6, 2, 10)

	-- Lava floor under everything: falling off = back to your checkpoint
	deco("lavafloor", farX / 2, -1, 0, farX + 60, 2, 100, 0)

	return parts, farX
end
-- LAYOUT END

local LAVA = Color3.fromRGB(255, 85, 0)
local GOLD = Color3.fromRGB(255, 200, 40)
local CHECK = Color3.fromRGB(40, 220, 120)

local function rgb(t)
	return Color3.fromRGB(t[1], t[2], t[3])
end

local function playerFromHit(hit)
	local model = hit:FindFirstAncestorOfClass("Model")
	if not model then return nil end
	return Players:GetPlayerFromCharacter(model), model
end

local function killFromHit(hit)
	local model = hit:FindFirstAncestorOfClass("Model")
	if not model then return end
	local humanoid = model:FindFirstChildOfClass("Humanoid")
	if humanoid and humanoid.Health > 0 then
		humanoid.Health = 0
	end
end

local function notify(player, text, color)
	notifyEvent:FireClient(player, text, color)
end

local function getStats(player)
	local ls = player:FindFirstChild("leaderstats")
	if not ls then return nil end
	return ls:FindFirstChild("Stage"), ls:FindFirstChild("Coins"), ls:FindFirstChild("Wins")
end

-- BUILD THE COURSE ----------------------------------------------------
local course = Instance.new("Folder")
course.Name = "Course"
local coinFolder = Instance.new("Folder")
coinFolder.Name = "Coins"
coinFolder.Parent = course

local checkpoints = {}
local spinners = {}
local startPad, finishPad

local function newPart(s, className, color, material)
	local p = Instance.new(className or "Part")
	p.Anchored = true
	p.Size = Vector3.new(s.sx, s.sy, s.sz)
	p.CFrame = CFrame.new(s.x, s.y, s.z)
	p.Color = color
	p.Material = material or Enum.Material.SmoothPlastic
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = course
	return p
end

local function addLabel(part, text, color, height, width)
	local bb = Instance.new("BillboardGui")
	bb.Size = UDim2.new(width or 8, 0, 2.5, 0) -- in studs, so it gets smaller far away
	bb.StudsOffset = Vector3.new(0, height, 0)
	bb.MaxDistance = 150
	bb.Adornee = part
	local t = Instance.new("TextLabel")
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundTransparency = 1
	t.Text = text
	t.TextScaled = true
	t.Font = Enum.Font.FredokaOne
	t.TextColor3 = color
	t.TextStrokeTransparency = 0
	t.Parent = bb
	bb.Parent = part
end

local function makeKill(part)
	part.Touched:Connect(killFromHit)
end

local function makeVanish(part)
	local busy = false
	local solid = part.Transparency
	part.Touched:Connect(function(hit)
		if busy then return end
		if not playerFromHit(hit) then return end
		busy = true
		local fade = TweenService:Create(part, TweenInfo.new(VANISH_DELAY), {Transparency = 0.75})
		fade:Play()
		task.wait(VANISH_DELAY)
		part.Transparency = 1
		part.CanCollide = false
		task.wait(VANISH_BACK)
		part.CanCollide = true
		part.Transparency = solid
		busy = false
	end)
end

local function makeCoin(part)
	part.Touched:Connect(function(hit)
		if part:GetAttribute("Taken") then return end
		local player = playerFromHit(hit)
		if not player then return end
		local _, coins = getStats(player)
		if not coins then return end
		part:SetAttribute("Taken", true)
		part.Transparency = 1
		coins.Value = coins.Value + 1
		task.delay(COIN_RESPAWN, function()
			part.Transparency = 0
			part:SetAttribute("Taken", false)
		end)
	end)
end

local function makeCheckpoint(part, n)
	part:SetAttribute("Stage", n)
	part.Touched:Connect(function(hit)
		local player = playerFromHit(hit)
		if not player then return end
		local stage = getStats(player)
		if stage and n > stage.Value then
			stage.Value = n
			notify(player, "Checkpoint! Stage " .. n .. " / " .. STAGES, CHECK)
		end
	end)
end

local layout = buildLayout()
for _, s in ipairs(layout) do
	local color = COLORS[s.stage] and rgb(COLORS[s.stage]) or Color3.fromRGB(240, 240, 245)
	if s.kind == "start" then
		startPad = newPart(s, "SpawnLocation", Color3.fromRGB(245, 245, 250))
		startPad.Name = "Start"
		startPad.Neutral = true
		startPad.Duration = 0
		addLabel(startPad, GAME_NAME, GOLD, 9, 24)
		addLabel(startPad, "Reach the gold trophy!", Color3.fromRGB(255, 255, 255), 6, 18)
	elseif s.kind == "platform" then
		newPart(s, "Part", color)
	elseif s.kind == "vanish" then
		local p = newPart(s, "Part", color, Enum.Material.Glass)
		p.Name = "VanishingFloor"
		p.Transparency = 0.15
		makeVanish(p)
	elseif s.kind == "checkpoint" then
		local p = newPart(s, "Part", CHECK)
		p.Name = "Checkpoint" .. s.stage
		checkpoints[s.stage] = p
		makeCheckpoint(p, s.stage)
		addLabel(p, tostring(s.stage), Color3.fromRGB(255, 255, 255), 4, 4)
	elseif s.kind == "lava" or s.kind == "lavafloor" then
		local p = newPart(s, "Part", LAVA, Enum.Material.Neon)
		p.Name = (s.kind == "lava") and "Lava" or "LavaFloor"
		makeKill(p)
	elseif s.kind == "truss" then
		local p = newPart(s, "TrussPart", color)
		p.Name = "ClimbTruss"
	elseif s.kind == "spinner" then
		local p = newPart(s, "Part", LAVA, Enum.Material.Neon)
		p.Name = "SpinningLava"
		p.CanCollide = false
		spinners[#spinners + 1] = {part = p, center = p.CFrame, angle = 0}
	elseif s.kind == "coin" then
		local p = newPart(s, "Part", GOLD, Enum.Material.Neon)
		p.Name = "Coin"
		p.Shape = Enum.PartType.Cylinder
		p.CanCollide = false
		p.Parent = coinFolder
		makeCoin(p)
	elseif s.kind == "finish" then
		finishPad = newPart(s, "Part", GOLD)
		finishPad.Name = "Finish"
	elseif s.kind == "trophy" then
		local stem = newPart({x = s.x, y = s.y + 2, z = s.z, sx = 1.5, sy = 4, sz = 1.5}, "Part", GOLD, Enum.Material.Neon)
		stem.CanCollide = false
		local cup = newPart({x = s.x, y = s.y + 5, z = s.z, sx = 4, sy = 4, sz = 4}, "Part", GOLD, Enum.Material.Neon)
		cup.Shape = Enum.PartType.Ball
		cup.CanCollide = false
		addLabel(cup, "FINISH", GOLD, 4, 10)
	end
end
course.Parent = workspace

-- Spinning lava bar: turn it every frame and kill anyone inside it
local overlap = OverlapParams.new()
RunService.Heartbeat:Connect(function(dt)
	for _, sp in ipairs(spinners) do
		sp.angle = sp.angle + dt * SPIN_SPEED
		sp.part.CFrame = sp.center * CFrame.Angles(0, sp.angle, 0)
		for _, hit in ipairs(workspace:GetPartsInPart(sp.part, overlap)) do
			killFromHit(hit)
		end
	end
end)

-- SAVING ----------------------------------------------------------------
local store = nil
pcall(function()
	store = DataStoreService:GetDataStore(SAVE_KEY)
end)

local function loadData(player)
	if not store then return nil end
	for _ = 1, 3 do
		local ok, data = pcall(function()
			return store:GetAsync("p_" .. player.UserId)
		end)
		if ok then
			return (type(data) == "table") and data or nil
		end
		task.wait(1)
	end
	return nil
end

local function saveData(player)
	if not store then return end
	local stage, coins, wins = getStats(player)
	if not (stage and coins and wins) then return end
	local data = {stage = stage.Value, coins = coins.Value, wins = wins.Value}
	pcall(function()
		store:SetAsync("p_" .. player.UserId, data)
	end)
end

-- PLAYERS ---------------------------------------------------------------
local function spawnCFrameFor(stage)
	local pad = checkpoints[stage] or startPad
	-- stand on the pad, facing along the course (+X)
	return CFrame.new(pad.Position + Vector3.new(0, pad.Size.Y / 2 + 3, 0)) * CFrame.Angles(0, -math.pi / 2, 0)
end

local function sendToCheckpoint(player, character)
	local stage = getStats(player)
	if not stage or stage.Value <= 0 then return end -- stage 0 spawns on the Start pad by itself
	local root = character:WaitForChild("HumanoidRootPart", 10)
	if not root or not character.Parent then return end
	local cf = spawnCFrameFor(stage.Value)
	-- make sure the platform is loaded on the player's device before they land on it
	pcall(function()
		player:RequestStreamAroundAsync(cf.Position, 5)
	end)
	if character.Parent then
		character:PivotTo(cf)
	end
end

local function onPlayerAdded(player)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local stage = Instance.new("IntValue")
	stage.Name = "Stage"
	stage.Parent = ls
	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Parent = ls
	local wins = Instance.new("IntValue")
	wins.Name = "Wins"
	wins.Parent = ls
	ls.Parent = player

	player.CharacterAdded:Connect(function(character)
		sendToCheckpoint(player, character)
	end)

	local data = loadData(player)
	if data and player.Parent then
		stage.Value = math.clamp(tonumber(data.stage) or 0, 0, STAGES)
		coins.Value = math.max(tonumber(data.coins) or 0, 0)
		wins.Value = math.max(tonumber(data.wins) or 0, 0)
		if stage.Value > 0 then
			notify(player, "Welcome back! Stage " .. stage.Value, CHECK)
			if player.Character then
				sendToCheckpoint(player, player.Character)
			end
		end
	end
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, player in ipairs(Players:GetPlayers()) do
	task.spawn(onPlayerAdded, player)
end

Players.PlayerRemoving:Connect(saveData)
game:BindToClose(function()
	for _, player in ipairs(Players:GetPlayers()) do
		saveData(player)
	end
end)

task.spawn(function()
	while true do
		task.wait(60)
		for _, player in ipairs(Players:GetPlayers()) do
			saveData(player)
		end
	end
end)

-- WINNING ---------------------------------------------------------------
local winning = {}
finishPad.Touched:Connect(function(hit)
	local player = playerFromHit(hit)
	if not player or winning[player] then return end
	local stage, _, wins = getStats(player)
	if not stage or stage.Value < STAGES then return end
	winning[player] = true
	wins.Value = wins.Value + 1
	notify(player, "YOU WIN! Total wins: " .. wins.Value, GOLD)
	saveData(player)
	task.wait(4)
	stage.Value = 0
	if player.Parent then
		player:LoadCharacter() -- back to the start to play again
	end
	winning[player] = nil
end)
