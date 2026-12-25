---
type: method
interface: IRevisionCloud
member: GetNext
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud.GetNext

Gets the next revision cloud in a drawing view or sheet.

## Signature

```csharp
System.Object GetNext()
```

## Return Value

IRevisionCloud

## Remarks

You can traverse the revision cloud annotations in a drawing view as follows:
1. Call IView::GetFirstRevisionCloud to get the first revision cloud.
2. Call this method IView::GetRevisionCloudCount times to access the other revision clouds.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IView.GetRevisionClouds`
