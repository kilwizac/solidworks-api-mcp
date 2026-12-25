---
type: property
interface: IMirrorSolidFeatureData
member: Merge
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IMirrorSolidFeatureData.Merge

Gets or sets the merge results option for the mirrored solid feature in a multibody part.

## Signature

```csharp
System.Boolean Merge {get; set;}
```

## Return Value

True enables the merge results option, false does not

## Remarks

The merge results option tells the SOLIDWORKS Design software whether to merge the new body or bodies with existing bodies in the multibody part. This property is set to True by default.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Mirror Solid Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_CSharp.htm)
- [Get Mirror Solid Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_VBNET.htm)
- [Get Mirror Solid Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Data_Example_VB.htm)
