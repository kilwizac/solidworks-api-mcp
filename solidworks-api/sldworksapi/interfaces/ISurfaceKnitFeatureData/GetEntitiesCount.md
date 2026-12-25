---
type: method
interface: ISurfaceKnitFeatureData
member: GetEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfaceKnitFeatureData.GetEntitiesCount

Gets the number of knit faces and surfaces for this Surface-Knit feature.

## Signature

```csharp
System.Int32 GetEntitiesCount()
```

## Return Value

Number of knit entities

## Remarks

Call this method before calling ISurfaceKnitFeatureData::IGetEntities.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Get Knit Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Knit_Surface_Data_Example_VB.htm)

## See Also

- `ISurfaceKnitFeatureData.ISetEntities`
- `ISurfaceKnitFeatureData.Entities`
