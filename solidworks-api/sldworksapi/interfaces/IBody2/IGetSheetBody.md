---
type: method
interface: IBody2
member: IGetSheetBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IGetSheetBody

Gets a sheet (surface) body in this body.

## Signature

```csharp
Body2 IGetSheetBody(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of sheet body

## Return Value

Pointer to the sheet body corresponding to the index

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.GetSheetBody`
