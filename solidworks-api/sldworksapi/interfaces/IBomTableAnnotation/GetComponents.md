---
type: method
interface: IBomTableAnnotation
member: GetComponents
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [dimensions]
---

# IBomTableAnnotation.GetComponents

Obsolete. Superseded by IBomTableAnnotation::GetComponents2.

## Signature

```csharp
System.Object GetComponents(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table where to get the components; 0-based index

## Return Value

Array of components in the specified row

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IBomTableAnnotation.GetComponentsCount`
- `IBomTableAnnotation.IGetComponents`
