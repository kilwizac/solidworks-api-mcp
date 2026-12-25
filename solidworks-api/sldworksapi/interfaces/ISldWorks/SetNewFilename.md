---
type: method
interface: ISldWorks
member: SetNewFilename
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.SetNewFilename

Sets the name of the new SOLIDWORKS file.

## Signature

```csharp
System.Boolean SetNewFilename(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name for new SOLIDWORKS file

## Return Value

True if the name of the new SOLIDWORKS file is set, false if not

## Remarks

Use with SldWorks FileNewPreNotifyEventHandler.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
