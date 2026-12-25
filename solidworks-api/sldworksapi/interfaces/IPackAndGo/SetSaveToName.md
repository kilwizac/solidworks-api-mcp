---
type: method
interface: IPackAndGo
member: SetSaveToName
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [file-io, ui]
---

# IPackAndGo.SetSaveToName

Obsolete. Superseded by IPackAndGo::SetSaveToName2.

## Signature

```csharp
System.Boolean SetSaveToName(System.Boolean Override, System.String SaveToName)
```

## Parameters

- `Override` (System.Boolean): True to override the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames, false to not
- `SaveToName` (System.String): Path or the path and filename of the Zip file to use to override the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames

## Return Value

True if the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames are overridden, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IPackAndGo.GetSaveToName`
- `IPackAndGo.FlattenToSingleFolder`
