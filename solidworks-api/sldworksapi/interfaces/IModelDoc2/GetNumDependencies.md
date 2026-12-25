---
type: method
interface: IModelDoc2
member: GetNumDependencies
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetNumDependencies

Gets the number of strings returned by IModelDoc2::GetDependencies2.

## Signature

```csharp
System.Int32 GetNumDependencies(System.Int32 Traverseflag, System.Int32 Searchflag)
```

## Parameters

- `Traverseflag` (System.Int32): True to traverse down into all dependent files, false for only the highest level within the dependencies
- `Searchflag` (System.Int32): True to apply the current search criteria, false to return the dependent file information as it was stored

## Return Value

Number of strings returned by IModelDoc2::GetDependencies2

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.IGetNumDependencies2`
- `IModelDoc2.IGetDependencies2`
- `ISldWorks.GetDocumentDependencies2`
- `ISldWorks.GetDocumentDependenciesCount`
- `ISldWorks.IGetDocumentDependencies2`
- `ISldWorks.IGetDocumentDependenciesCount2`
