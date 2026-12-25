---
type: method
interface: IPackAndGo
member: GetExternalDocuments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IPackAndGo.GetExternalDocuments

Gets the paths and filenames of the non-SOLIDWORKS files added to Pack And Go.

## Signature

```csharp
System.Boolean GetExternalDocuments(out System.Object DocumentNames)
```

## Parameters

- `DocumentNames` (System.Object): Array of strings of the paths and filenames of the non-SOLIDWORKS files added to Pack and Go

## Return Value

True if the paths and filenames of the non-SOLIDWORKS files are returned, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IPackAndGo.AddExternalDocuments`
