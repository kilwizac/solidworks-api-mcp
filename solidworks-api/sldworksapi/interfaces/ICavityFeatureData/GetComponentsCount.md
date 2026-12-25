---
type: method
interface: ICavityFeatureData
member: GetComponentsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICavityFeatureData.GetComponentsCount

Gets the number of design components in this cavity feature.

## Signature

```csharp
System.Int32 GetComponentsCount()
```

## Remarks

Call this method before calling ICavityFeatureData::IGetComponents.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICavityFeatureData.ISetComponents`
- `ICavityFeatureData.Components`
