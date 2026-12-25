---
type: method
interface: IRevisionCloud
member: IGetNext
returns: RevisionCloud
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud.IGetNext

Gets the next revision cloud in a drawing view or sheet.

## Signature

```csharp
RevisionCloud IGetNext()
```

## Return Value

- in-process, unmanaged C++: Pointer to an IRevisionCloud
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

You can traverse the revision cloud annotations in a drawing view as follows:
1. Call IView::IGetFirstRevisionCloud to get the first revision cloud.
2. Call this method IView::GetRevisionCloudCount times to access the other revision clouds.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IView.IGetRevisionClouds`
