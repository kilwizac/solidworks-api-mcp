---
type: property
interface: ISurfaceKnitFeatureData
member: Entities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
readonly: false
---

# ISurfaceKnitFeatureData.Entities

Gets or sets the knitted faces and surfaces.

## Signature

```csharp
System.Object Entities {get; set;}
```

## Return Value

Array of knit entities (faces and surfaces)

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Get Knit Surface Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Knit_Surface_Data_Example_VB.htm)

## See Also

- `ISurfaceKnitFeatureData.GetEntitiesCount`
- `ISurfaceKnitFeatureData.IGetEntities`
- `ISurfaceKnitFeatureData.ISetEntities`
