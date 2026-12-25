---
type: method
interface: IModelDoc2
member: AddPropertyExtension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.AddPropertyExtension

Adds a property extension to this model.

## Signature

```csharp
System.Int32 AddPropertyExtension(System.Object PropertyExtension)
```

## Parameters

- `PropertyExtension` (System.Object): Value of the property extension to add to the model (see Remarks)

## Return Value

Size of the array to which the property extension value is added

## Remarks

To use this method:
1. Declare the variable.
2. Assign the variable a value: float, integer, or string.
3. Call this method to add the value to the model.

The 1-based array is a first-in-last-out structured list, whose size is used by IModelDoc2::GetPropertyExtension to access the property extension..

NOTE: SOLIDWORKS recommends that you use IAttribute, IAttributeDef, and IParameter instead of this method. These interfaces provide more flexibility.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ResetPropertyExtension`
