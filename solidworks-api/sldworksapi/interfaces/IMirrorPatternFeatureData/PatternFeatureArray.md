---
type: property
interface: IMirrorPatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# IMirrorPatternFeatureData.PatternFeatureArray

Gets or sets the seed features to use to create the mirror pattern.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Seed features on which this pattern feature is based

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Mirror Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Mirror Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Mirror Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Feature_Data_Example_VB.htm)

## See Also

- `IMirrorPatternFeatureData.GetPatternFeatureCount`
- `IMirrorPatternFeatureData.IGetPatternFeatureArray`
- `IMirrorPatternFeatureData.ISetPatternFeatureArray`
