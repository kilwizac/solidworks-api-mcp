---
type: property
interface: ISurfaceOffsetFeatureData
member: Entities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP4
categories: [features]
readonly: false
---

# ISurfaceOffsetFeatureData.Entities

Gets or sets the offset surfaces and faces of this surface offset feature.

## Signature

```csharp
System.Object Entities {get; set;}
```

## Return Value

Array of offset surface or face feature entities

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2012 SP04, Revision Number 20.4

## Examples

- [Get Offset Surface Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VB.htm)
- [Get Offset Surface Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_VBNET.htm)
- [Get Offset Surface Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Offset_Surface_Data_Example_CSharp.htm)

## See Also

- `ISurfaceOffsetFeatureData.GetEntitiesCount`
- `ISurfaceOffsetFeatureData.IGetEntities`
- `ISurfaceOffsetFeatureData.ISetEntities`
