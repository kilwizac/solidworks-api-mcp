---
type: property
interface: IIndentFeatureData
member: ToolBodyRegion
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, geometry]
readonly: false
---

# IIndentFeatureData.ToolBodyRegion

Gets or sets the tool body region for the indent feature.

## Signature

```csharp
System.Object ToolBodyRegion {get; set;}
```

## Return Value

Tool body region, which can be an array of faces or vertices

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Indent Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_CSharp.htm)
- [Insert Indent Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VBNET.htm)
- [Insert Indent Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VB.htm)

## See Also

- `IIndentFeatureData.GetBodiesCount`
- `IIndentFeatureData.TargetBody`
