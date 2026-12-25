---
type: method
interface: IModelDocExtension
member: InsertStackedBalloon
returns: Note
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertStackedBalloon

Obsolete. Superseded by IModelDocExtension::InsertStackedBalloon2.

## Signature

```csharp
Note InsertStackedBalloon(System.Int32 Style, System.Int32 Size, System.Int32 UpperTextStyle, System.String UpperText, System.Int32 LowerTextStyle, System.String LowerText, System.Double CustomSize, System.Boolean ShowQuantity, System.Int16 QuantityPlacement, System.String QuantityDenotationText)
```

## Parameters

- `Style` (System.Int32): Balloon style as defined in swBalloonStyle_e
- `Size` (System.Int32): Balloon size as defined in swBalloonFit_e
- `UpperTextStyle` (System.Int32): Style for the upper text of the balloon as defined in swBalloonTextContent_e
- `UpperText` (System.String): Upper text in the balloon
- `LowerTextStyle` (System.Int32): Style for the lower text of the balloon as defined in swBalloonTextContent_e; valid for balloons only and Style must be set to swBS_SplitCirc
- `LowerText` (System.String): Lower text in the balloon; valid for balloons only and Style must be set to swBS_SplitCirc
- `CustomSize` (System.Double): User-defined size of the balloon; Size must be set to swBF_UserDef
- `ShowQuantity` (System.Boolean): True to show quantity, false to not
- `QuantityPlacement` (System.Int16):

  Placement of quantity value:
  - 0 = Left
  - 1 = Right
  - 2 = Top
  - 3 = Bottom
- `QuantityDenotationText` (System.String): Denotation text for quantity

## Return Value

Note

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `INote.IsStackedBalloon`
- `IBalloonStack`
