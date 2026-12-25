---
type: property
interface: IImportIgesData
member: IncludeOnlyLevels
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
readonly: true
---

# IImportIgesData.IncludeOnlyLevels

Gets the levels (layers) to import.

## Signature

```csharp
System.Object IncludeOnlyLevels {get;}
```

## Return Value

Array of longs or integers (see Long vs. Integer) indicating the levels to import

## Remarks

IImportIgesData::IncludeAllLevels must be false to use this property.

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## See Also

- `IImportIgesData.ProcessByLevel`
- `IImportIgesData.SetLevels`
