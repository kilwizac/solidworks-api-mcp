---
type: method
interface: IFace2
member: GetPropertyExtension
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetPropertyExtension

Gets the property extension on this face.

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

- `IFace2.ResetPropertyExtension`
- `IFace2.AddPropertyExtension`
