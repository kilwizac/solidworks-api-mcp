---
type: property
interface: IModelDocExtension
member: ViewDisplayRealView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.ViewDisplayRealView

Gets or sets the RealView Graphics setting.

## Signature

```csharp
System.Boolean ViewDisplayRealView {get; set;}
```

## Return Value

True if RealView Graphics is set, false if not

## Remarks

When you apply a material to a part, use RealView Graphics to display the model with realistic-looking materials. RealView Graphics is available with supported graphics cards only. See the SOLIDWORKS Help for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Appearance File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Appearance_Filename_Example_CSharp.htm)
- [Get Appearance File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Appearance_Filename_Example_VBNET.htm)
- [Get Appearance File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Appearance_Filename_Example_VB.htm)

## See Also

- `IMaterialVisualPropertiesData.RealView`
