namespace SpriteKind {
    export const Overlay = SpriteKind.create()
}
namespace StatusBarKind {
    export const Progress = StatusBarKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`StonePathB`, function (sprite, location) {
    if (Level == 5) {
        music.stopAllSounds()
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        tiles.setCurrentTilemap(tilemap`level1`)
        music.play(music.createSong(hex`0078000408020302001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001243c004000012004001c00100500640000041e000004000000000000000000000000000a040004300000000400011d08000c00011d10001400011d18001c00011d20002400011b28002c00011b30003400011b38003c00011b09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.LoopingInBackground)
        Level = 1
        tiles.placeOnTile(PersomSprite, tiles.getTileLocation(13, 7))
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWallTop0`, function (sprite7, location7) {
    timer.background(function () {
        sprites.destroy(WallOverlay)
        WallOverlay = sprites.create(img`
            ................................
            ................................
            ................................
            ................................
            ................................
            ................................
            ................................
            cccccccccccccccccccccccccccccccc
            dddbdddddddbdddddddbdddddddbdddd
            dddbdddddddbdddddddbdddddddbdddd
            dddbdddddddbdddddddbdddddddbdddd
            cccccccccccccccccccccccccccccccc
            dddddddbdddddddbdddddddbdddddddb
            dddddddbdddddddbdddddddbdddddddb
            dddddddbdddddddbdddddddbdddddddb
            cccccccccccccccccccccccccccccccc
            `, SpriteKind.Overlay)
        tiles.placeOnTile(WallOverlay, tiles.getTileLocation(sprite7.tilemapLocation().column, sprite7.tilemapLocation().row))
    })
    timer.background(function () {
        pauseUntil(() => !(tiles.tileAtLocationEquals(tiles.getTileLocation(sprite7.tilemapLocation().column, sprite7.tilemapLocation().row), assets.tile`BrickWallTop0`)))
        sprites.destroy(WallOverlay)
    })
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWall4`, function (sprite52, location52) {
    music.stopAllSounds()
    tiles.setCurrentTilemap(tilemap`level1`)
    music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    tiles.placeOnTile(sprite52, tiles.getTileLocation(12, 3))
    music.play(music.createSong(hex`0078000408020302001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001243c004000012004001c00100500640000041e000004000000000000000000000000000a040004300000000400011d08000c00011d10001400011d18001c00011d20002400011b28002c00011b30003400011b38003c00011b09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.LoopingInBackground)
    Level = 1
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    SaveData("…")
    if ((PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor48`) || PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor49`)) && PlayerAction == "None") {
        PlayerAction = "EditingSign"
        timer.background(function () {
            story.showPlayerChoices("EDIT PAGE 1", "EDIT PAGE 2", "CLOSE EDITOR")
            if (!(story.checkLastAnswer("CLOSE EDITOR"))) {
                if (story.checkLastAnswer("EDIT PAGE 1")) {
                    TemporaryStringVar = "a"
                } else {
                    TemporaryStringVar = "b"
                }
                blockSettings.writeString("SignText" + Level + TemporaryStringVar, game.askForString("SIGNPOST TEXT EDITOR", 64, true))
            }
        })
    }
    PlayerAction = "None"
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor59`, true)
    tileUtil.setWalls(assets.tile`GrassFloor87`, false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWall3`, function (sprite52, location52) {
    music.stopAllSounds()
    tiles.setCurrentTilemap(tilemap`level7`)
    music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    tiles.placeOnTile(sprite52, tiles.getTileLocation(7, 14))
    music.play(music.createSong(assets.song`Forest Forge`), music.PlaybackMode.LoopingInBackground)
    Level = 7
})
function Do_start_songs () {
    while (Level == 2) {
        while (tiles.tileAtLocationEquals(PersomSprite.tilemapLocation(), assets.tile`Black`)) {
            while (Level == 2) {
                music.play(music.createSong(hex`0078000408020202001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001203c004000012409010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.InBackground)
                pause(3879)
                pause(1)
            }
        }
        while (Level == 2) {
            music.play(music.createSong(hex`0078000408020302001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001243c004000012004001c00100500640000041e000004000000000000000000000000000a040004300000000400011d08000c00011d10001400011d18001c00011d20002400011b28002c00011b30003400011b38003c00011b09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.InBackground)
            pause(3880)
        }
    }
}
controller.anyButton.onEvent(ControllerButtonEvent.Pressed, function () {
    characterAnimations.setCharacterAnimationsEnabled(PersomSprite, true)
    if (!(story.isMenuOpen())) {
        controller.moveSprite(PersomSprite, 100, 100)
    }
    characterAnimations.loopFrames(
    PersomSprite,
    assets.animation`PersomWakDown`,
    100,
    characterAnimations.rule(Predicate.MovingDown)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    assets.animation`PersomWalkUp`,
    100,
    characterAnimations.rule(Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingUp, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 b 1 1 1 1 b 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 d 1 1 1 1 d 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 1 1 1 1 1 f 1 1 f 
        f 1 1 1 f f f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d d 1 1 1 1 1 d f 
        . f d 1 1 1 d f f d 1 1 1 d f . 
        . . f f f f f . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingDown)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 f 1 1 1 f 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 f 1 1 1 f 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 f 1 1 1 f 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 f 1 1 1 f 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 f 1 1 1 f 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 b 1 1 1 b 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 d 1 1 1 d 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 f 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 f f f f f f 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d b d 1 1 1 d f 
        . f d 1 1 1 1 d b d 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 f 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 f 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 f 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 f 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 f 1 1 1 f 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 b 1 1 1 b 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . f f f f f f f f f f f f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 d f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 d 1 1 1 d 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 f 1 1 1 1 f 
        f 1 1 1 f f f f f f 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f 
        f d 1 1 1 d b d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d b d 1 1 1 1 d f . 
        . . f f f f f f f f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 f 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 1 1 1 f . 
        . f 1 1 f f f f f f 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 b 1 1 1 1 1 1 1 1 f . 
        . f d 1 1 1 1 b 1 1 1 1 1 1 1 d f . 
        . . f d 1 1 1 f 1 1 1 1 1 1 d f . . 
        . . . f f f f . f f f f f f f . . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 f 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 1 1 1 f . 
        . f 1 1 f f f f f f 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f d 1 1 1 1 1 b 1 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 d b d 1 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 d b d 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d f d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d f . f d 1 1 1 1 d f . 
        . . f f f f f . . . f f f f f f . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 f 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 1 1 1 f . 
        . f 1 1 f f f f f f 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 b 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 b 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 b 1 1 1 1 1 1 1 f . 
        . f d 1 1 1 1 1 b 1 1 1 1 1 1 d f . 
        . . f d 1 1 1 1 f 1 1 1 1 1 d f . . 
        . . . f f f f f . f f f f f f . . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 f 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 1 1 1 f . 
        . f 1 1 f f f f f f 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 1 d f 
        f d 1 1 1 1 1 1 1 b 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 d b d 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 d b d 1 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 d f d 1 1 1 1 1 1 d f 
        . f d 1 1 1 d f . f d 1 1 1 1 d f . 
        . . f f f f f . . . f f f f f f . . 
        `],
    100,
    characterAnimations.rule(Predicate.MovingLeft)
    )
    characterAnimations.loopFrames(
    PersomSprite,
    [img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 f f f f f f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 b 1 1 1 1 1 f . 
        . f d 1 1 1 1 1 1 1 b 1 1 1 1 d f . 
        . . f d 1 1 1 1 1 1 f 1 1 1 d f . . 
        . . . f f f f f f f . f f f f . . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 f f f f f f 1 1 f . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        f 1 1 1 1 1 1 1 1 1 b 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 1 1 d b d 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 d b d 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d f d 1 1 1 1 1 d f 
        . f d 1 1 1 1 d f . f d 1 1 1 d f . 
        . . f f f f f f . . . f f f f f . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 f f f f f f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 b 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 b 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 b 1 1 1 1 1 1 f . 
        . f d 1 1 1 1 1 1 b 1 1 1 1 1 d f . 
        . . f d 1 1 1 1 1 f 1 1 1 1 d f . . 
        . . . f f f f f f . f f f f f . . . 
        `,img`
        . . . f f f f f f f f f f f f . . . 
        . . f d 1 1 1 1 1 1 1 1 1 1 d f . . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 1 1 f 1 1 f 1 1 f . 
        . f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 f 1 1 1 1 1 1 1 1 f . 
        . f 1 1 1 1 1 1 f f f f f f 1 1 f . 
        . f d 1 1 1 1 1 1 1 1 1 1 1 1 1 f . 
        f d 1 1 1 1 1 1 1 1 1 1 1 1 1 d f . 
        f 1 1 1 1 1 1 1 b 1 1 1 1 1 1 1 d f 
        f 1 1 1 1 1 1 d b d 1 1 1 1 1 1 1 f 
        f 1 1 1 1 1 1 1 d b d 1 1 1 1 1 1 f 
        f d 1 1 1 1 1 1 d f d 1 1 1 1 1 d f 
        . f d 1 1 1 1 d f . f d 1 1 1 d f . 
        . . f f f f f f . . . f f f f f . . 
        `],
    100,
    characterAnimations.rule(Predicate.MovingRight)
    )
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor48`, function (sprite, location) {
    textSprite = textsprite.create("A:READ B:EDIT", 9, 15)
    textSprite.setFlag(SpriteFlag.StayInScreen, true)
    sprites.destroy(textSprite, effects.bubbles, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWallTop5`, function (sprite, location) {
    if (Level == 6) {
        tiles.setWallAt(tiles.getTileLocation(6, 5), true)
        tiles.setWallAt(tiles.getTileLocation(8, 5), true)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if ((PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor48`) || PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor49`)) && PlayerAction == "None") {
        PlayerAction = "ReadingSign"
        game.setDialogFrame(img`
            c c c c c c c c c c c c c c c 
            c b b b b b b b b b b b b b c 
            c c c c c c c c c c c c c c c 
            c e e e e e e e e e e e e e c 
            c e 1 1 1 1 1 1 1 1 1 d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d d d d d d d d d d e c 
            c e d d 1 1 1 1 1 1 1 1 1 e c 
            c e e e e e e e e e e e e e c 
            c c c c c c c c c c c c c c c 
            `)
        timer.background(function () {
            game.showLongText(blockSettings.readString("SignText" + Level + "a"), DialogLayout.Top)
        })
        game.showLongText(blockSettings.readString("SignText" + Level + "b"), DialogLayout.Top)
    }
    if (PersomSprite.tileKindAt(TileDirection.Top, assets.tile`BrickWall1`)) {
        tiles.placeOnTile(PersomSprite, tiles.getTileLocation(blockSettings.readNumberArray("LevelLocation")[0], 0))
        console.logValue("Spot", "Column " + blockSettings.readNumberArray("LevelLocation")[0] + ", row" + blockSettings.readNumberArray("LevelLocation")[1])
        Level = blockSettings.readNumber("LevelNumber")
        tiles.setCurrentTilemap(levelIndex[1])
        music.stopAllSounds()
        music.play(audioIndex[blockSettings.readNumber("LevelNumber")], music.PlaybackMode.LoopingInBackground)
        LoadedFromSave = true
    }
    pauseUntil(() => !(PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor48`) || PersomSprite.tileKindAt(TileDirection.Top, assets.tile`GrassFloor49`)))
    PlayerAction = "None"
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor42`, function (sprite7, location7) {
    sprite7.setImage(img`
        b b b b b b b b b b b b b b b b 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        b b b b b b b b b b b b b b b b 
        `)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor93`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor91`, true)
})
function SaveData (Label: string) {
    textSprite = textsprite.create(Label, 15, 1)
    textSprite.setStayInScreen(true)
    textSprite.setFlag(SpriteFlag.RelativeToCamera, true)
    blockSettings.writeNumber("LevelNumber", Level)
    console.logValue("Level", 0)
    pause(500)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    blockSettings.writeNumberArray("LevelLocation", [PersomSprite.tilemapLocation().column, PersomSprite.tilemapLocation().row])
    console.logValue("Spot", "column" + PersomSprite.tilemapLocation().column + ", row" + PersomSprite.tilemapLocation().row)
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWallTop1`, function (sprite, location) {
    if (Level == 6) {
        tiles.setWallAt(tiles.getTileLocation(6, 5), false)
        tiles.setWallAt(tiles.getTileLocation(8, 5), false)
    } else if (Level == 1) {
        sprites.destroy(WallOverlay)
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(sprite.tilemapLocation().column, sprite.tilemapLocation().row), assets.tile`BrickWallTop1`)) {
            WallOverlay = sprites.create(img`
                dddbdddddddbdddddddbdddddddbdddd
                dddbdddddddbdddddddbdddddddbdddd
                dddbdddddddbdddddddbdddddddbdddd
                cccccccccccccccccccccccccccccccc
                dddddddbdddddddbdddddddbdddddddb
                dddddddbdddddddbdddddddbdddddddb
                dddddddbdddddddbdddddddbdddddddb
                cccccccccccccccccccccccccccccccc
                dddbdddddddbdddddddbdddddddbdddd
                dddbdddddddbdddddddbdddddddbdddd
                dddbdddddddbdddddddbdddddddbdddd
                cccccccccccccccccccccccccccccccc
                dddddddbdddddddbdddddddbdddddddb
                dddddddbdddddddbdddddddbdddddddb
                dddddddbdddddddbdddddddbdddddddb
                cccccccccccccccccccccccccccccccc
                `, SpriteKind.Overlay)
            tiles.placeOnTile(WallOverlay, tiles.getTileLocation(sprite.tilemapLocation().column, sprite.tilemapLocation().row))
            WallOverlay.follow(sprite, 50)
            timer.background(function () {
                pauseUntil(() => !(tiles.tileAtLocationEquals(tiles.getTileLocation(sprite.tilemapLocation().column, sprite.tilemapLocation().row), assets.tile`BrickWallTop1`)))
                sprites.destroy(WallOverlay)
            })
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWallLightShadow`, function (sprite52, location52) {
    Level = 1
    music.stopAllSounds()
    tiles.setCurrentTilemap(tilemap`level1`)
    music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    tiles.placeOnTile(sprite52, tiles.getTileLocation(2, 7))
    music.play(music.createSong(hex`0078000408020302001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001243c004000012004001c00100500640000041e000004000000000000000000000000000a040004300000000400011d08000c00011d10001400011d18001c00011d20002400011b28002c00011b30003400011b38003c00011b09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.LoopingInBackground)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor43`, function (sprite7, location7) {
    sprite7.setImage(img`
        b b b b b b b b b b b b b b b b 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        c c c c c c c c c c c c c c c c 
        `)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`MazeWarpTileOpen`, function (sprite, location) {
    if (Level == 7) {
        music.stopAllSounds()
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        tiles.placeOnTile(sprite, tiles.getTileLocation(4, 3))
        tiles.setCurrentTilemap(tilemap`level8`)
        Level = 8
        music.play(music.createSong(assets.song`Get Any Further`), music.PlaybackMode.LoopingInBackground)
        sprites.destroyAllSpritesOfKind(SpriteKind.Overlay, effects.blizzard, 500)
    } else if (Level == 8) {
        music.stopAllSounds()
        tiles.setCurrentTilemap(tilemap`level7`)
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        tiles.placeOnTile(sprite, tiles.getTileLocation(4, 4))
        music.play(music.createSong(assets.song`Forest Forge`), music.PlaybackMode.LoopingInBackground)
        Level = 7
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`MazeWarpTileClosed`, function (sprite, location) {
    tileUtil.replaceAllTiles(assets.tile`MazeWarpTileClosed`, assets.tile`MazeWarpTileOpen`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWallTop8`, function (sprite2, location2) {
    tiles.setCurrentTilemap(tilemap`level6`)
    tiles.placeOnTile(sprite2, tiles.getTileLocation(11, 4))
    Level = 6
    music.stopAllSounds()
    music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408040402001c000c960064006d019001000478002c010000640032000000000a060005780000000400012008000c0001200c001000012418001c00012020002400012924002800012528002c00012230003400012938003c00012540004400012244004800012548004c00012758005c0001295c006000012460006400012068006c0001226c007000012570007400012778007c00012c7c008000012904001c00100500640000041e000004000000000000000000000000000a04000448000000040001081000140001081400180001082000240001083000340001083400380001084000440001085000540001085400580001085c006000010870007400010874007800010805001c000f0a006400f4010a0000040000000000000000000000000000000002780000000400011d08000c00011d0c001000011918001c00011d20002400011924002800011b28002c00011d30003400011d38003c00012040004400011d44004800011948004c00011958005c0001195c006000011d60006400011d68006c00011e6c007000011b70007400011978007c00011d7c008000012009010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8007e000000010001100800090001131000110001101400150001101800190001132000210001102800290001133000310001103400350001103800390001134000410001104800490001135000510001105400550001105800590001135c005d0001106800690001137000710001117400750001117800790001137c007d000113`), music.PlaybackMode.LoopingInBackground)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor49`, function (sprite, location) {
    textSprite = textsprite.create("A:READ B:EDIT", 7, 15)
    textSprite.setFlag(SpriteFlag.StayInScreen, true)
    sprites.destroy(textSprite, effects.bubbles, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickWall0`, function (sprite5, location5) {
    if (Level == 2) {
        music.stopAllSounds()
        Level = 3
        PersomSprite.x += -3
        tiles.setCurrentTilemap(tilemap`level3`)
        tiles.placeOnTile(sprite5, tiles.getTileLocation(0, 9))
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        music.play(music.createSong(hex`0078000408020202001c000c960064006d019001000478002c010000640032000000000a060005600000000400012204000800012508000c0001290c001000012210001400012514001800012918001c0001221c002000012520002400012024002800012428002c0001272c003000012030003400012434003800012738003c0001203c004000012409010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8003c000000010001100800090001141000110001101800190001142000210001102800290001143000310001103400350001143800390001103c003d000114`), music.PlaybackMode.LoopingInBackground)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor73`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor59`, true)
    tileUtil.setWalls(assets.tile`GrassFloor61`, false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor90`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor93`, true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`StonePathA2`, function (sprite, location) {
    if (Level == 1) {
        music.stopAllSounds()
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        tiles.setCurrentTilemap(tilemap`level5`)
        tiles.placeOnTile(PersomSprite, tiles.getTileLocation(2, 7))
        Level = 5
        music.play(music.createSong(hex`0078000408020503001c0001dc00690000045e0100040000000000000000000005640001040003300000000800011b08001000011d10001800011b18002000011d20002800011928003000011b30003800011938004000011b05001c000f0a006400f4010a0000040000000000000000000000000000000002480000000400011d08000c00011b0c001000011d14001800011b18001c00011d1c002000011b20002400011828002c0001162c003000011834003800011638003c0001183c004000011b06001c00010a006400f401640000040000000000000000000000000000000002600000000400012204000800012508000c0001250c001000012210001400012514001800012518001c0001221c002000012020002400011e24002800012428002c0001242c003000011e30003400012434003800012438003c00011e3c004000012007001c00020a006400f401640000040000000000000000000000000000000003180004000800011110001400011124002800011230003400011209010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800480000000100011008000900010f0c000d00011014001500010f1800190001101c001d00010f20002100011328002900010f2c002d00011334003500010f3800390001133c003d00010f`), music.PlaybackMode.LoopingInBackground)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor91`, false)
    tileUtil.setWalls(assets.tile`GrassFloor59`, false)
    tileUtil.setWalls(assets.tile`GrassFloor93`, false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor89`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor93`, true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`BrickFadeShadowWall`, function (sprite2, location2) {
    if (!(Level == 6)) {
        tiles.setCurrentTilemap(tilemap`level6`)
        tiles.placeOnTile(PersomSprite, tiles.getTileLocation(7, 11))
        Level = 6
        music.stopAllSounds()
        music.play(music.createSoundEffect(WaveShape.Noise, 1, 5000, 255, 0, 576, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        music.play(music.createSong(hex`0078000408040402001c000c960064006d019001000478002c010000640032000000000a060005780000000400012008000c0001200c001000012418001c00012020002400012924002800012528002c00012230003400012938003c00012540004400012244004800012548004c00012758005c0001295c006000012460006400012068006c0001226c007000012570007400012778007c00012c7c008000012904001c00100500640000041e000004000000000000000000000000000a04000448000000040001081000140001081400180001082000240001083000340001083400380001084000440001085000540001085400580001085c006000010870007400010874007800010805001c000f0a006400f4010a0000040000000000000000000000000000000002780000000400011d08000c00011d0c001000011918001c00011d20002400011924002800011b28002c00011d30003400011d38003c00012040004400011d44004800011948004c00011958005c0001195c006000011d60006400011d68006c00011e6c007000011b70007400011978007c00011d7c008000012009010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8007e000000010001100800090001131000110001101400150001101800190001132000210001102800290001133000310001103400350001103800390001134000410001104800490001135000510001105400550001105800590001135c005d0001106800690001137000710001117400750001117800790001137c007d000113`), music.PlaybackMode.LoopingInBackground)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`GrassFloor59`, function (sprite, location) {
    tileUtil.setWalls(assets.tile`GrassFloor61`, true)
    tileUtil.setWalls(assets.tile`GrassFloor87`, true)
})
let ShadowOverlay: Sprite = null
let TreeOverlay: Sprite = null
let textSprite: TextSprite = null
let TemporaryStringVar = ""
let WallOverlay: Sprite = null
let LoadedFromSave = false
let audioIndex: music.Playable[] = []
let levelIndex: tiles.TileMapData[] = []
let Level = 0
let PersomSprite: Sprite = null
let PlayerAction = ""
PlayerAction = "None"
game.setDialogCursor(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . b c . . . . . . 
    . . . . . . . b b b c . . . . . 
    . . . . . . . b b b c . . . . . 
    . . . . . . b b b b c . . . . . 
    . . . . . . b b c b b c . . . . 
    . . . . . b b b c b b c . . . . 
    . . . . . b b b c c b b c . . . 
    . . . . b b b c c c b b c . . . 
    . . . b b b b b b b b b c . . . 
    . . . b b b b b b b b b b c . . 
    . . b b b b c . . b b b b c . . 
    . . b b b c . . . . b b b b c . 
    . b b b b c . . . . b b b b c . 
    . b b b c . . . . . . b b b c . 
    . . . . . . . . . . . . . . . . 
    `)
PersomSprite = sprites.create(img`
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
    `, SpriteKind.Player)
scene.cameraFollowSprite(PersomSprite)
timer.background(function () {
    Do_start_songs()
})
tiles.setCurrentTilemap(tilemap`level2`)
tiles.placeOnTile(PersomSprite, tiles.getTileLocation(3, 2))
Level = 2
levelIndex = [
tilemap`level1`,
tilemap`level2`,
tilemap`level3`,
tilemap`level4`,
tilemap`level5`,
tilemap`level6`,
tilemap`level7`,
tilemap`level8`
]
audioIndex = [
music.createSong(assets.song`Back In the Lands`),
music.createSong(assets.song`Back In the Lands`),
music.createSong(assets.song`Back In the Lands`),
music.createSong(assets.song`Backsurt`),
music.createSong(hex`0078000408020503001c0001dc00690000045e0100040000000000000000000005640001040003300000000800011b08001000011d10001800011b18002000011d20002800011928003000011b30003800011938004000011b05001c000f0a006400f4010a0000040000000000000000000000000000000002480000000400011b08000c00011d0c001000011b14001800011d18001c00011b1c002000011920002400011828002c0001162c003000011834003800011638003c0001183c004000011b06001c00010a006400f401640000040000000000000000000000000000000002600000000400012204000800012508000c0001250c001000012210001400012514001800012518001c0001221c002000012020002400011e24002800012428002c0001242c003000011e30003400012434003800012438003c00011e3c004000012007001c00020a006400f401640000040000000000000000000000000000000003180004000800011410001400011424002800011630003400011609010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800480000000100011008000900010f0c000d00011014001500010f1800190001101c001d00010f20002100011328002900010f2c002d00011334003500010f3800390001133c003d00010f`),
music.createSong(assets.song`Pumped Dump1`),
music.createSong(assets.song`Forth in the Forest`),
music.createSong(assets.song`Forth in the Forest0`)
]
if (!(blockSettings.exists("EnableShadowOverlays"))) {
    SaveData("LOADING...")
    blockSettings.writeString("EnableShadowOverlays", "T")
}
LoadedFromSave = false
menu.addmenuoption("TOGGLE SHADOWS", img`
    ................................
    ................................
    ................................
    .........aa.....................
    ........addaaa..................
    ........adddddaaa...............
    ........addddddddaaa............
    ........adddddddddddaaa.........
    ........adddd4444ddddddcc.......
    ........addd4444444ddddddc......
    ........addd444444444ddddc......
    ........addd4444444444dddc......
    ........addd4444444444dddc......
    ........cddd4444444444dddc......
    ........cdaaaaa4444444dddc......
    ........caddddda444444dddc......
    ........ad111ddda44444dddc......
    ........ad111ddda44444dddc......
    ........ad111ddda44444dddc......
    ........addddddbc44444dddc......
    ........addddbbbcf444ddddc......
    ..dd.....adbbbbc..cccddddc......
    ..ddd.....ccccc......ccddc......
    ..ddd..................cc.......
    ..dd..d.........................
    ..d..ddd........................
    ..d..ddd........................
    ....ddddd.......................
    ....dd..........................
    ................................
    ................................
    ................................
    `, function () {
    if (blockSettings.readString("EnableShadowOverlays") == "T") {
        blockSettings.writeString("EnableShadowOverlays", "F")
    } else {
        blockSettings.writeString("EnableShadowOverlays", "T")
    }
})
game.onUpdateInterval(5000, function () {
    if (Level == 7) {
        sprites.destroyAllSpritesOfKind(SpriteKind.Overlay, effects.none, 5000)
        tileUtil.forEachTileInMap(tileUtil.currentTilemap(), function (column, row, location) {
            if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`OverlayForestLeavesSpawner`)) {
                TreeOverlay = sprites.create(img`
                    ..ffffffffffffffffffffffffffffffffffffffffffff..
                    .f86666666666666666666666666666666666666666668f.
                    f8666666666666666666666666666666666666666666668f
                    f6666666666666666666666666666666666666666666666f
                    f6699666666996666669966666699666666996666669966f
                    f6699966996999669969996699699966996999669969996f
                    f6669969996699699966996999669969996699699966996f
                    f6666669966666699666666996666669966666699666666f
                    f6666666666666666666666666666666666666666666666f
                    f8666666666666666666666666666666666666666666668f
                    f8866666666666666666666666666666666666666666688f
                    f8888888888888888888888888888888888888888888888f
                    f8888866886668668866686688666866886668668866888f
                    f6888866686688666866886668668866686688666866886f
                    .f68888888888888888888888888888888888888888886f.
                    ..ffffffffffffffffffffffffffffffffffffffffffff..
                    `, SpriteKind.Overlay)
                tiles.placeOnTile(TreeOverlay, tiles.getTileLocation(column, row))
                TreeOverlay.setFlag(SpriteFlag.Ghost, true)
            } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`OverlayDarkTreeBark`)) {
                TreeOverlay = sprites.create(img`
                    ................
                    ................
                    ................
                    ................
                    ................
                    ................
                    ................
                    ................
                    ..fccccccccccf..
                    ..fcceecccccbcf.
                    ..fceeecccccbcf.
                    ..fceecceecccf..
                    .fcbcccceeeccf..
                    .fcbccccceeccf..
                    ..fccccccccccf..
                    ..fcceecccccbcf.
                    ..fceeeceeccbcf.
                    ..fceecceeeccf..
                    .fcbccccceeccf..
                    .fcbceeccccccf..
                    ..fceeeccccccf..
                    ..fceecceeccbcf.
                    ..fccccceeecbcf.
                    ..fcccccceeccf..
                    ..fccccccccccf..
                    ..fcceecccccbcf.
                    ..fceeecccccbcf.
                    ..fceecceecccf..
                    .fcbcccceeeccf..
                    .fcbccccceeccf..
                    ..fccccccccccf..
                    ..fcceecccccbcf.
                    `, SpriteKind.Overlay)
                tiles.placeOnTile(TreeOverlay, tiles.getTileLocation(column, row))
                TreeOverlay.setFlag(SpriteFlag.AutoDestroy, true)
            }
        })
    } else {
        sprites.destroyAllSpritesOfKind(SpriteKind.Overlay, effects.disintegrate, 500)
        if (blockSettings.readString("EnableShadowOverlays") == "T") {
            tileUtil.forEachTileInMap(tileUtil.currentTilemap(), function (column, row, location) {
                if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`Black`) || tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`BrickFadeShadowWall`)) {
                    ShadowOverlay = sprites.create(img`
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        `, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.Ghost, true)
                } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`BrickWall3`)) {
                    ShadowOverlay = sprites.create(assets.image`16`, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.AutoDestroy, true)
                } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`BrickShadowGrass`)) {
                    ShadowOverlay = sprites.create(img`
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        f . f . f . f . f . f . f . f . 
                        . f . f . f . f . f . f . f . f 
                        . . f . f . f . f . f . f . f . 
                        . . . . . f . f . f . f . f . f 
                        . . . . . . f . f . f . f . f . 
                        . . . . . . . . . f . f . f . f 
                        . . . . . . . . . . f . f . f . 
                        . . . . . . . . . . . . . f . f 
                        . . . . . . . . . . . . . . f . 
                        `, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.AutoDestroy, true)
                } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`GrassFloor87`) || tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`GrassFloor61`)) {
                    ShadowOverlay = sprites.create(img`
                        . 6 . 6 . . . . . . . . . . . . 
                        6 . 6 . 6 . . . . . . . . . . . 
                        . 6 . 6 . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . 6 . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . 6 . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . . . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . . . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . . . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        . 6 . . . . . . . . . . . . . . 
                        6 . 6 . . . . . . . . . . . . . 
                        `, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.GhostThroughWalls, true)
                } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`GrassFloor88`)) {
                    ShadowOverlay = sprites.create(img`
                        . 6 . . . . . . . . . . . . . . 
                        6 . . . . . . . . . . . . . . . 
                        . 6 . . . . . . . . . . . . . . 
                        6 . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        6 . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        6 . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        `, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.GhostThroughWalls, true)
                } else if (tileUtil.tileIs(tileUtil.currentTilemap(), tiles.getTileLocation(column, row), assets.tile`GrassFloor93`)) {
                    ShadowOverlay = sprites.create(img`
                        . . . . . . . . . . . . . . . 6 
                        . . . . . . . . . . . . . . 6 . 
                        . . . . . . . . . . . . . . . 6 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . 6 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . 6 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        `, SpriteKind.Overlay)
                    tiles.placeOnTile(ShadowOverlay, tiles.getTileLocation(column, row))
                    ShadowOverlay.setFlag(SpriteFlag.GhostThroughWalls, true)
                }
            })
        }
    }
})
game.onUpdateInterval(15000, function () {
    SaveData("SAVING...")
})
