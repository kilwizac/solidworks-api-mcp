---
type: method
interface: ISldWorks
member: GetFilePLMID
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP3
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetFilePLMID

Gets the Product Lifecycle Management (PLM) ID of the specified file stored in 3DEXPERIENCE.

## Signature

```csharp
System.String GetFilePLMID(System.String FilePath)
```

## Parameters

- `FilePath` (System.String): Name of file

## Return Value

PLM ID

## Remarks

This method is valid only for SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Availability

SOLIDWORKS 2022 SP03, Revision Number 30.3
