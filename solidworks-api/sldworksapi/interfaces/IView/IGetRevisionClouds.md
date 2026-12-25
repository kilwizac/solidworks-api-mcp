---
type: method
interface: IView
member: IGetRevisionClouds
returns: RevisionCloud
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.IGetRevisionClouds

Gets all of the revision cloud annotations in this view.

## Signature

```csharp
RevisionCloud IGetRevisionClouds(System.Int32 NumRevClouds)
```

## Parameters

- `NumRevClouds` (System.Int32): Number of revision cloud annotations in this view (see Remarks)

## Return Value

- in-process, unmanaged C++: Pointer to an array of revision cloud annotations
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IView::GetRevisionCloudCount to populate NumRevClouds.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IView.GetFirstRevisionCloud`
- `IView.GetRevisionClouds`
- `IView.IGetFirstRevisionCloud`
