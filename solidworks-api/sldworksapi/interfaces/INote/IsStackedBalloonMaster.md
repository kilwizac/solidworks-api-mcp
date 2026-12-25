---
type: method
interface: INote
member: IsStackedBalloonMaster
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# INote.IsStackedBalloonMaster

Gets whether this note is the master note of a balloon stack.

## Signature

```csharp
System.Boolean IsStackedBalloonMaster()
```

## Return Value

True if this note is the master note of a balloon stack, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get BOM Balloon Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_CSharp.htm)
- [Get BOM Balloon Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VBNET.htm)
- [Get BOM Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `INote.GetBalloonOptions`
