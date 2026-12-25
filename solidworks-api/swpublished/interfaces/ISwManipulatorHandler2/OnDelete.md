---
type: method
interface: ISwManipulatorHandler2
member: OnDelete
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwManipulatorHandler2.OnDelete

Called when the SOLIDWORKS document is closed.

## Signature

```csharp
System.Boolean OnDelete(System.Object pManipulator)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object

## Return Value

True if the add-in application deletes the manipulator, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See the ISwManipulatorHandler2 examples.
