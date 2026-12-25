---
type: method
interface: IModelDoc2
member: IGetNumDependencies2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetNumDependencies2

Gets the number of strings returned by IModelDoc2::IGetDependencies2.

## Signature

```csharp
System.Int32 IGetNumDependencies2(System.Boolean Traverseflag, System.Boolean Searchflag, System.Boolean AddReadOnlyInfo)
```

## Parameters

- `Traverseflag` (System.Boolean): True to traverse down into all dependent files, false for only the highest level within the dependencies
- `Searchflag` (System.Boolean): True to apply the current search criteria, false to return the dependent file information as it was stored
- `AddReadOnlyInfo` (System.Boolean): True to obtain read-only information with each dependent file

## Return Value

Number of strings returned by IModelDoc2::IGetDependencies2

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetNumDependencies`
- `IModelDoc2.GetDependencies2`
- `ISldWorks.GetDocumentDependencies2`
- `ISldWorks.IGetDocumentDependencies2`
- `ISldWorks.IGetDocumentDependenciesCount2`
