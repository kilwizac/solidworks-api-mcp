---
type: method
interface: IModelDocExtension
member: EditBalloonProperties2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
---

# IModelDocExtension.EditBalloonProperties2

Edits the selected balloon's properties.

## Signature

```csharp
System.Object EditBalloonProperties2(System.Int32 Style, System.Int32 Size, System.Int32 UpperTextStyle, System.String UpperText, System.Int32 LowerTextStyle, System.String LowerText, System.Double CustomSize, System.Boolean ShowQuantity, System.Int16 QuantityPlacement, System.String QuantityDenotationText, System.Double QuantityDistance)
```

## Parameters

- `Style` (System.Int32): Style of balloon as defined in swBalloonStyle_e
- `Size` (System.Int32): Balloon size as defined in swBalloonFit_e
- `UpperTextStyle` (System.Int32): Balloon text style as defined in swBalloonTextContent_e
- `UpperText` (System.String):

  Text for the balloon; valid only if UpperTextStyle is one of the following:
  - swBalloonTextContent_e.swBalloonTextCustom
  - swBalloonTextContent_e.swBalloonTextCustomProperties
  - swBalloonTextContent_e.swBalloonTextCutListProperties
- `LowerTextStyle` (System.Int32): Lower text style as defined in swBalloonTextContent_e; valid only if Style is swBalloonStyle_e.swBS_SplitCirc
- `LowerText` (System.String):

  Text for the lower text in the balloon; valid only if Style is swBalloonStyle_e.swBS_SplitCirc and LowerTextStyle is one of the following:
  - swBalloonTextContent_e.swBalloonTextCustom
  - swBalloonTextContent_e.swBalloonTextCustomProperties
  - swBalloonTextContent_e.swBalloonTextCutListProperties
- `CustomSize` (System.Double): User-defined size of the balloon; valid only if Size is swBalloonFit_e.swBF_UserDef
- `ShowQuantity` (System.Boolean): True to show quantity, false to not
- `QuantityPlacement` (System.Int16): Placement of quantity value as defined in swBalloonQuantityPlacement_e; valid only if ShowQuantity is true
- `QuantityDenotationText` (System.String): Denotation text for quantity; valid only if ShowQuantity is true
- `QuantityDistance` (System.Double): Distance between the balloon and the quantity; valid only if ShowQuantity is true

## Return Value

Note

## Remarks

Before calling this method, select the balloon annotation whose properties you want to edit.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Edit Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Balloon_Example_VB.htm)
- [Edit Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Balloon_Example_VBNET.htm)
- [Edit Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Balloon_Example_CSharp.htm)

## See Also

- `INote.SetBalloon`
- `INote.SetBomBalloonText`
