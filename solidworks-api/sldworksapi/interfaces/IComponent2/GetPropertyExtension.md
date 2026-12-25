---
type: method
interface: IComponent2
member: GetPropertyExtension
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.GetPropertyExtension

Gets the property extension on this component.

## Signature

```csharp
System.Object GetPropertyExtension(System.Int32 ID)
```

## Parameters

- `ID` (System.Int32): 0

## Return Value

Value of the property extension

## Remarks

SOLIDWORKS recommends that you use the IAttribute, IAttributeDef, and IParameter interfaces instead of this method. These interfaces provide more flexibility.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.AddPropertyExtension`
- `IComponent2.ResetPropertyExtension`
