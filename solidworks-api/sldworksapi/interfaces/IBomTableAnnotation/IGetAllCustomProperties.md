---
type: method
interface: IBomTableAnnotation
member: IGetAllCustomProperties
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [dimensions]
---

# IBomTableAnnotation.IGetAllCustomProperties

Gets the list of available custom properties that can be used for a custom properties column in this BOM table annotation.

## Signature

```csharp
System.String IGetAllCustomProperties(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of available custom properties

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings of available custom properties

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

To get the number of custom properties, use IBomTableAnnotation::GetAllCustomPropertiesCount.

The list of available custom properties includes all of the items in the BOM table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12

## See Also

- `IBomTableAnnotation.GetAllCustomProperties`
- `IBomTableAnnotation.GetColumnCustomProperty`
