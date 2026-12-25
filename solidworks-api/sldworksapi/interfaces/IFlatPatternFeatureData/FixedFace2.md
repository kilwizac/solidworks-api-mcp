---
type: property
interface: IFlatPatternFeatureData
member: FixedFace2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# IFlatPatternFeatureData.FixedFace2

Gets or sets the fixed face of this Flat-Pattern feature.

## Signature

```csharp
System.Object FixedFace2 {get; set;}
```

## Return Value

Fixed face (or edge for cylindrical sheet metal parts)

## Remarks

The difference between this method and the now obsolete IFlatPatternFeatureData::FixedFace is that this method successfully returns the fixed face of a Flat-Pattern feature in a sheet metal part created in any version of SOLIDWORKS.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Fixed Face of Flat-Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Flat-Pattern_Feature_Example_VB.htm)
- [Get Fixed Face of Flat-Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Flat-Pattern_Feature_Example_VBNET.htm)
- [Get Fixed Face of Flat-Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Flat-Pattern_Feature_Example_CSharp.htm)
