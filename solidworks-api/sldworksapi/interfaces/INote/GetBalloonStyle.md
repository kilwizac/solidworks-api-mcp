---
type: method
interface: INote
member: GetBalloonStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# INote.GetBalloonStyle

Gets the balloon style of this note.

## Signature

```csharp
System.Int32 GetBalloonStyle()
```

## Return Value

Balloon style as defined in swBalloonStyle_e

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get BOM Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `INote.GetBalloonOptions`
