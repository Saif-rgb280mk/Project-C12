--[[
	Rainbow Obby - client script
	Put this LocalScript in StarterPlayer > StarterPlayerScripts.

	Shows the "Stage 3 / 10" bar at the top, pop-up messages
	like "Checkpoint!", and makes the coins spin.
]]

local STAGES = 10

local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local player = Players.LocalPlayer

-- SCREEN ----------------------------------------------------------------
local gui = Instance.new("ScreenGui")
gui.Name = "ObbyHUD"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")

local bar = Instance.new("TextLabel")
bar.AnchorPoint = Vector2.new(0.5, 0)
bar.Position = UDim2.new(0.5, 0, 0, 12)
bar.Size = UDim2.fromOffset(220, 44)
bar.BackgroundColor3 = Color3.fromRGB(30, 30, 60)
bar.BackgroundTransparency = 0.2
bar.TextColor3 = Color3.fromRGB(255, 255, 255)
bar.Font = Enum.Font.FredokaOne
bar.TextSize = 26
bar.Text = "Stage 0 / " .. STAGES
bar.Parent = gui
local barCorner = Instance.new("UICorner")
barCorner.CornerRadius = UDim.new(0, 14)
barCorner.Parent = bar

local toast = Instance.new("TextLabel")
toast.AnchorPoint = Vector2.new(0.5, 0.5)
toast.Position = UDim2.fromScale(0.5, 0.3)
toast.Size = UDim2.fromScale(0.8, 0.12)
toast.BackgroundTransparency = 1
toast.TextScaled = true
toast.Font = Enum.Font.FredokaOne
toast.TextColor3 = Color3.fromRGB(255, 255, 255)
toast.TextStrokeTransparency = 0
toast.TextTransparency = 1
toast.TextStrokeColor3 = Color3.fromRGB(20, 20, 40)
toast.Parent = gui
local toastSize = Instance.new("UITextSizeConstraint")
toastSize.MaxTextSize = 64
toastSize.Parent = toast

local toastId = 0
local function showToast(text, color)
	toastId = toastId + 1
	local myId = toastId
	toast.Text = text
	toast.TextColor3 = color or Color3.fromRGB(255, 255, 255)
	toast.TextTransparency = 0
	toast.TextStrokeTransparency = 0
	toast.Position = UDim2.fromScale(0.5, 0.33)
	TweenService:Create(toast, TweenInfo.new(0.35, Enum.EasingStyle.Back), {Position = UDim2.fromScale(0.5, 0.3)}):Play()
	task.delay(2, function()
		if myId ~= toastId then return end -- a newer message took over
		TweenService:Create(toast, TweenInfo.new(0.5), {TextTransparency = 1, TextStrokeTransparency = 1}):Play()
	end)
end

ReplicatedStorage:WaitForChild("ObbyNotify").OnClientEvent:Connect(showToast)

-- STAGE BAR -------------------------------------------------------------
task.spawn(function()
	local stage = player:WaitForChild("leaderstats"):WaitForChild("Stage")
	local function update()
		bar.Text = "Stage " .. stage.Value .. " / " .. STAGES
	end
	update()
	stage.Changed:Connect(update)
end)

-- SPINNING COINS --------------------------------------------------------
task.spawn(function()
	local coins = workspace:WaitForChild("Course"):WaitForChild("Coins")
	local home = {}
	local angle = 0
	RunService.RenderStepped:Connect(function(dt)
		angle = angle + dt * 2
		for _, coin in ipairs(coins:GetChildren()) do
			local base = home[coin]
			if not base then
				base = coin.CFrame
				home[coin] = base
			end
			coin.CFrame = base * CFrame.Angles(0, angle, 0) + Vector3.new(0, math.sin(angle * 1.5) * 0.3, 0)
		end
	end)
end)
