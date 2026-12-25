---
type: property
interface: IMotionPlotAxisFeatureData
member: Component
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, features]
readonly: false
---

# IMotionPlotAxisFeatureData.Component

Gets or sets the component of the result vector quantity.

## Signature

```csharp
System.Int32 Component {get; set;}
```

## Return Value

Component of the result vector quantity as defined in swMotionPlotAxisComponent_e

## Remarks

Some motion study results, such as linear displacement/velocity results, are a 3D vector where x, y, and z can be the component of the quantity. For example, if you want the x component of the result vector, then set this property to swMotionPlotAxisComponent_X.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Plots and Get Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_CSharp.htm)
- [Create Plots and Get Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_VBNET.htm)
- [Create Plots and Get Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plots_and_Get_Values_Example_VB.htm)

## See Also

- `IMotionPlotAxisFeatureData.ReferencePart`
