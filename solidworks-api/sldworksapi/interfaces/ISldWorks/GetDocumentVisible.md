---
type: method
interface: ISldWorks
member: GetDocumentVisible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetDocumentVisible

Gets the visibility of the document to open.

## Signature

```csharp
System.Boolean GetDocumentVisible(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Document type as defined by swDocumentTypes_e

## Return Value

True if the document will be visible when opened, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
