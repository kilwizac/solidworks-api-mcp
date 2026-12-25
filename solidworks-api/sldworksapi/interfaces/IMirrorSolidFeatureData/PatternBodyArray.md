---
type: property
interface: IMirrorSolidFeatureData
member: PatternBodyArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
readonly: false
---

# IMirrorSolidFeatureData.PatternBodyArray

Gets or sets the seed bodies to pattern for this mirror solid feature.

## Signature

```csharp
System.Object PatternBodyArray {get; set;}
```

## Return Value

Array of seed bodies to pattern

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Mirror Solid Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_CSharp.htm)
- [Get Mirror Solid Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_VBNET.htm)
- [Get Mirror Solid Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Data_Example_VB.htm)

## See Also

- `IMirrorSolidFeatureData.GetPatternBodyCount`
- `IMirrorSolidFeatureData.IGetPatternBodyArray`
- `IMirrorSolidFeatureData.ISetPatternBodyArray`
