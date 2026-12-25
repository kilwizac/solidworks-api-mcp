---
type: method
interface: IBomTableAnnotation
member: GetComponentsCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [dimensions]
---

# IBomTableAnnotation.GetComponentsCount

Obsolete. Superseded by IBomTableAnnotation::GetComponentsCount2.

## Signature

```csharp
System.Int32 GetComponentsCount(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table where to get the number of components; 0-based index

## Return Value

Number of components in the specified row

## Remarks

Call this method before calling IBomTableAnnotation::IGetComponents to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IBomTableAnnotation.GetComponents`
