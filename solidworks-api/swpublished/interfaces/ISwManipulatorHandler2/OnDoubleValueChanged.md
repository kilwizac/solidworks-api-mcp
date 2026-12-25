---
type: method
interface: ISwManipulatorHandler2
member: OnDoubleValueChanged
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwManipulatorHandler2.OnDoubleValueChanged

Indicates if the new value for the specified item is accepted or not.

## Signature

```csharp
System.Boolean OnDoubleValueChanged(System.Object pManipulator, System.Int32 handleIndex, ref System.Double Value)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object
- `handleIndex` (System.Int32): ID of the value to change
- `Value` (System.Double): New value

## Return Value

True if successful, false if not

## Remarks

If the manipulator is a drag arrow manipulator, then the value is the length of the manipulator.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISwManipulatorHandler2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwManipulatorHandler2.html)
