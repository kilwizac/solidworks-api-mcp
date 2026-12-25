---
type: method
interface: IDraftFeatureData2
member: GetDraftedEntityCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IDraftFeatureData2.GetDraftedEntityCount

Gets the number of drafted entities for this draft feature.

## Signature

```csharp
System.Int16 GetDraftedEntityCount()
```

## Return Value

Number of drafted entities

## Remarks

Call this method before calling IDraftFeatureData2::IGetDraftedEntities to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.GetDraftedEntities`
