---
type: method
interface: INote
member: GetBalloonPadding
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# INote.GetBalloonPadding

Gets the balloon padding of this note.

## Signature

```csharp
System.Double GetBalloonPadding()
```

## Return Value

Balloon padding

## Remarks

This method is valid only if INote::GetBalloonSize is set to swBalloonFit_e.swBF_Tightest.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Get BOM Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)
- [Get BOM Balloon Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VBNET.htm)
- [Get BOM Balloon Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_CSharp.htm)

## See Also

- `INote.SetBalloonPadding`
- `INote.GetBalloonOptions`
