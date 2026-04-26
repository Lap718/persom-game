def on_overlap_tile(sprite, location):
    sprite.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f d 1 1 1 1 1 1 1 1 d f . .
        . f d 1 1 1 1 1 1 1 1 1 1 d f .
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f
        f 1 1 1 1 1 f 1 1 1 1 1 f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 f 1 1 1 1 1 1 1 1 f 1 f
        f 1 1 1 1 f f f f f f f f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 f d 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 d f 1 1 1 1 1 1 f
        f d 1 1 1 1 1 1 f 1 1 1 1 1 d f
        . f d 1 1 1 1 d f d 1 1 1 d f .
        . . f f f f f f . f f f f f . .
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile1
        """),
    on_overlap_tile)

def on_overlap_tile2(sprite7, location7):
    sprite7.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f d 1 1 1 1 1 1 1 1 d f . .
        . f d 1 1 1 1 1 1 1 1 1 1 d f .
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f
        f 1 1 1 1 1 f 1 1 1 1 1 f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f f f f f f f f f f f f f f f f
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        c c c c c c c c c c c c c c c c
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        BrickWallTop0
        """),
    on_overlap_tile2)

def on_button_pressed():
    controller.move_sprite(PersomSprite, 100, 100)
controller.any_button.on_event(ControllerButtonEvent.PRESSED, on_button_pressed)

def on_overlap_tile3(sprite6, location6):
    sprite6.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f a b b b b b b b b a f . .
        . f a b b b b b b b b b b a f .
        f a b b b b b b b b b b b b a f
        f b b b b b b b b b b b b b b f
        f b b b b b b b b b b b b b b f
        f b b b f b b b b b b b b b b f
        f b b b b f f f f f f f f f b f
        f b b b b b b b b b b b b b b f
        f b b b b b b b b b b b b b b f
        f b b b b b b b b b b b b b b f
        f b b b b b b f a b b b b b b f
        f b b b b b b a f b b b b b b f
        f a b b b b b b f b b b b b a f
        . f a b b b b a f a b b b a f .
        . . f f f f f f . f f f f f . .
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        BrickWallLightShadow
        """),
    on_overlap_tile3)

def on_overlap_tile4(sprite3, location3):
    sprite3.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f a b b b b b b b b a f . .
        . f a b b b b b b b b b b a f .
        f a b b b b b b b b b b b b a f
        f b b b b b b b b b b b b b b f
        f b b b b b b b b b b b b b b f
        f b b b f b b b b b b b b b b f
        f b b b b f f f f f f f f f b f
        f d d b b b b b b b b b b b b f
        f d d d d b b b b b b b b b b f
        f d d d d d d b b b b b b b b f
        f d d d d d d f a b b b b b b f
        f d d d d d d b f d b b b b b f
        f b d d d d d d f d d d b b a f
        . f b d d d d b f d d d d a f .
        . . f f f f f f . f f f f f . .
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile7
        """),
    on_overlap_tile4)

def on_overlap_tile5(sprite52, location52):
    tiles.set_current_tilemap(tilemap("""
        level1
        """))
    tiles.place_on_tile(sprite52, tiles.get_tile_location(2, 7))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        BrickWallShadow
        """),
    on_overlap_tile5)

def on_overlap_tile6(sprite5, location5):
    tiles.set_current_tilemap(tilemap("""
        level3
        """))
    tiles.place_on_tile(sprite5, tiles.get_tile_location(1, 9))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        BrickWall0
        """),
    on_overlap_tile6)

def on_overlap_tile7(sprite8, location8):
    sprite8.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f d 1 1 1 1 1 1 1 1 d f . .
        . f d 1 1 1 1 1 1 1 1 1 1 d f .
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f
        f 1 1 1 1 1 f 1 1 1 1 1 f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 f 1 1 1 1 1 1 1 1 f 1 f
        f 1 1 1 1 f f f f f f f f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 f d 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 d f 1 1 1 1 1 1 f
        f d 1 1 1 1 1 1 f 1 1 1 1 1 d f
        . f d 1 1 1 1 d f d 1 1 1 d f .
        . . f f f f f f . f f f f f . .
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile11
        """),
    on_overlap_tile7)

def on_overlap_tile8(sprite2, location2):
    sprite2.set_image(img("""
        . . . f f f f f f f f f f . . .
        . . f d 1 1 1 1 1 1 1 1 d f . .
        . f d 1 1 1 1 1 1 1 1 1 1 d f .
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f
        f 1 1 1 1 1 f 1 1 1 1 1 f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 f 1 1 1 1 1 1 1 1 f 1 f
        f 1 1 1 1 f f f f f f f f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 f d 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 d f 1 1 1 1 1 1 f
        f d 1 1 1 1 1 1 f 1 1 1 1 1 d f
        . f d 1 1 1 1 d f d 1 1 1 d f .
        . . f f f f f f . f f f f f . .
        """))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile6
        """),
    on_overlap_tile8)

PersomSprite: Sprite = None
info.set_life(10)
music.play(music.create_song(hex("""
        0078000408020302001c000c960064006d019001000478002c010000640032000000000a060005480000000400012008000c00012410001400012018001c0001201c002000012424002800012428002c0001272c003000012430003400012734003800012438003c0001203c004000012404001c00100500640000041e000004000000000000000000000000000a040004240000000400010d10001400010d18001c00010d28002c00010d38003c00010d3c004000011209010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80044000000010002130908000900030e0f141000110002130918001900021309200021000114280029000213062c002d000106300031000114380039000213093c003d00021517
        """)),
    music.PlaybackMode.LOOPING_IN_BACKGROUND)
PersomSprite = sprites.create(img("""
        . . . f f f f f f f f f f . . .
        . . f d 1 1 1 1 1 1 1 1 d f . .
        . f d 1 1 1 1 1 1 1 1 1 1 d f .
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f
        f 1 1 1 1 1 f 1 1 1 1 1 f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 f 1 1 1 1 1 1 1 1 f 1 f
        f 1 1 1 1 f f f f f f f f 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 f d 1 1 1 1 1 1 f
        f 1 1 1 1 1 1 d f 1 1 1 1 1 1 f
        f d 1 1 1 1 1 1 f 1 1 1 1 1 d f
        . f d 1 1 1 1 d f d 1 1 1 d f .
        . . f f f f f f . f f f f f . .
        """),
    SpriteKind.player)
tiles.set_current_tilemap(tilemap("""
    level2
    """))
tiles.place_on_tile(PersomSprite, tiles.get_tile_location(3, 2))
scene.camera_follow_sprite(PersomSprite)