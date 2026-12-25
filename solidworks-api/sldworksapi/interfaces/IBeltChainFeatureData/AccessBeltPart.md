---
type: method
interface: IBeltChainFeatureData
member: AccessBeltPart
returns: PartDoc
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, parts]
---

# IBeltChainFeatureData.AccessBeltPart

Gets the belt part.

## Signature

```csharp
PartDoc AccessBeltPart()
```

## Return Value

IPartDoc

## Remarks

This method is valid only if IBeltChainFeatureData::CreateBeltPart is true.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
