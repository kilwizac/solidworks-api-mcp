---
type: method
interface: ISelectionMgr
member: GetSelectedObjectsFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry, selections]
---

# ISelectionMgr.GetSelectedObjectsFace

Gets the face of the specified selection if the specified selection is a silhouette edge.

## Signature

```csharp
Face2 GetSelectedObjectsFace(System.Int32 AtIndex, System.Int32 Mark)
```

## Parameters

- `AtIndex` (System.Int32): Index position within the current list of selected items, where AtIndex ranges from 1 to ISelectionMgr::GetSelectedObjectCount2
- `Mark` (System.Int32):

  - 1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object

## Return Value

Face

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
