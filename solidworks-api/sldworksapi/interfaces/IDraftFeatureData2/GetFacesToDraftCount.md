---
type: method
interface: IDraftFeatureData2
member: GetFacesToDraftCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IDraftFeatureData2.GetFacesToDraftCount

Gets the number of faces that define the draft feature.

## Signature

```csharp
System.Int16 GetFacesToDraftCount()
```

## Return Value

Number of faces that define the draft feature

## Remarks

Call this method before calling IDraftFeatureData2::IGetFacesToDraft to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.FacesToDraft`
- `IDraftFeatureData2.ISetFacesToDraft`
