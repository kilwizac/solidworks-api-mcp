---
type: method
interface: ISwManipulatorHandler2
member: OnStringValueChanged
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwManipulatorHandler2.OnStringValueChanged

Indicates if the new value for the specified item is accepted or not.

## Signature

```csharp
System.Boolean OnStringValueChanged(System.Object pManipulator, System.Int32 handleIndex, ref System.String Value)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object
- `handleIndex` (System.Int32): ID of the string value to change
- `Value` (System.String): New string value

## Return Value

True if the add-in application accepts the new string value, false if not

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISwManipulatorHandler2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwManipulatorHandler2.html)
