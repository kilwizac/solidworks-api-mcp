---
type: method
interface: IBody2
member: AddPropertyExtension2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IBody2.AddPropertyExtension2

Adds a property extension to this body.

## Signature

```csharp
System.Int32 AddPropertyExtension2(System.Object PropertyExtension)
```

## Parameters

- `PropertyExtension` (System.Object): Value of the property extension to add to this body (see Remarks)

## Return Value

Size of the array to which the property extension value is added

## Remarks

To use this method:
1. Declare the variable.
2. Assign the variable a value: float, integer, or string.
3. Call this method to add the value to the body.

The 1-based array is a first-in-last-out structured list, whose size is used by IBody2::GetPropertyExtension2 to access the property extension.

NOTE: SOLIDWORKS recommends that you use the IAttribute, IAttributeDef, and IParameter interfaces instead of this method. These interfaces provide more flexibility.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBody2.ResetPropertyExtension2`
