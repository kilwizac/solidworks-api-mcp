---
type: property
interface: IDrSection
member: ScaleHatchPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings]
readonly: false
---

# IDrSection.ScaleHatchPattern

Gets or sets whether to scale the hatch pattern to the section view.

## Signature

```csharp
System.Boolean ScaleHatchPattern {get; set;}
```

## Return Value

True to scale the hatch pattern to the section view, false to not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Scale Hatch Pattern to Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Scale_Hatch_Pattern_With_Section_View_Example_CSharp.htm)
- [Scale Hatch Pattern to Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Scale_Hatch_Pattern_With_Section_View_Example_VBNET.htm)
- [Scale Hatch Pattern to Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Scale_Hatch_Pattern_With_Section_View_Example_VB.htm)

## See Also

- `IDrSection.GetAutoHatch`
- `IDrSection.SetAutoHatch`
- `IDrSection.RandomizeScale`
