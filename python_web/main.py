from browser import document, window

canvas = document["game-canvas"]
ctx = canvas.getContext("2d")

ground_y = 380
gravity = 1800
move_speed = 300
jump_velocity = -650

keys = set()

player = {
    "x": 120,
    "y": ground_y - 40,
    "width": 40,
    "height": 40,
    "velocity_x": 0,
    "velocity_y": 0,
    "on_ground": False,
}

world = {"width": canvas.width, "height": canvas.height}


def clamp(value, min_value, max_value):
    return max(min_value, min(max_value, value))


def handle_key_down(event):
    keys.add(event.code)
    if event.code == "Space" and player["on_ground"]:
        player["velocity_y"] = jump_velocity
        player["on_ground"] = False


def handle_key_up(event):
    keys.discard(event.code)


document.bind("keydown", handle_key_down)
document.bind("keyup", handle_key_up)

last_timestamp = window.performance.now()


def update_player(delta_seconds):
    moving_left = "ArrowLeft" in keys or "KeyA" in keys
    moving_right = "ArrowRight" in keys or "KeyD" in keys

    if moving_left and not moving_right:
        player["velocity_x"] = -move_speed
    elif moving_right and not moving_left:
        player["velocity_x"] = move_speed
    else:
        player["velocity_x"] = 0

    player["velocity_y"] += gravity * delta_seconds

    player["x"] += player["velocity_x"] * delta_seconds
    player["y"] += player["velocity_y"] * delta_seconds

    floor = ground_y - player["height"]
    if player["y"] >= floor:
        player["y"] = floor
        player["velocity_y"] = 0
        player["on_ground"] = True
    else:
        player["on_ground"] = False

    player["x"] = clamp(player["x"], 0, world["width"] - player["width"])


def draw_world():
    ctx.clearRect(0, 0, world["width"], world["height"])

    ctx.fillStyle = "#0b1018"
    ctx.fillRect(0, ground_y, world["width"], world["height"] - ground_y)

    ctx.fillStyle = "#2c3a52"
    ctx.fillRect(0, ground_y - 6, world["width"], 6)

    ctx.fillStyle = "#e7ecf4"
    ctx.fillRect(
        player["x"], player["y"], player["width"], player["height"]
    )


def game_loop(timestamp):
    global last_timestamp
    delta_seconds = (timestamp - last_timestamp) / 1000
    last_timestamp = timestamp

    update_player(delta_seconds)
    draw_world()
    window.requestAnimationFrame(game_loop)


window.requestAnimationFrame(game_loop)
