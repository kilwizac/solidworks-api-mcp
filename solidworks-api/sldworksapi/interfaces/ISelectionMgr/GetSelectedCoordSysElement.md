---
type: method
interface: ISelectionMgr
member: GetSelectedCoordSysElement
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [documents, selections]
---

# ISelectionMgr.GetSelectedCoordSysElement

Gets the selected coordinate system element.

## Signature

```csharp
System.Object GetSelectedCoordSysElement(System.Int32 Index, System.Int32 Mark)
```

## Parameters

- `Index` (System.Int32): Index position within the current list of selected items, where Index ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks

  Any other value = Value that was used to mark and select an object

## Return Value

ICoordinateSystemElement

## Remarks

After calling this method, call ISelectionMgr::IsCoordSysElementSelected.

## Availability

SOLIDWORKS 2025 SP1 and later

## Examples

- [ICoordinateSystemElement](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICoordinateSystemElement.html)
