---
type: method
interface: ISwManipulatorHandler2
member: OnHandleSelected
returns: void
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents, selections]
---

# ISwManipulatorHandler2.OnHandleSelected

Gets the selected handle for this manipulator.

## Signature

```csharp
void OnHandleSelected(System.Object pManipulator, System.Int32 handleIndex)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object
- `handleIndex` (System.Int32): Direction of the drag handle as defined by swDragArrowManipulatorOptions_e

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISwManipulatorHandler2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwManipulatorHandler2.html)
