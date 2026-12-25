---
type: method
interface: IBomTableAnnotation
member: IGetComponents
returns: Component2
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [dimensions]
---

# IBomTableAnnotation.IGetComponents

Obsolete. Superseded by IBomTableAnnotation::IGetComponents2.

## Signature

```csharp
Component2 IGetComponents(System.Int32 RowIndex, System.Int32 Count)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table where to get the components; 0-based index
- `Count` (System.Int32): Number of components in the specified row

## Return Value

- in-process, unmanaged C++: Pointer to an array of components in the specified row

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBomTableAnnotation::GetComponentsCount to get the value of Count.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IBomTableAnnotation.GetComponents`
