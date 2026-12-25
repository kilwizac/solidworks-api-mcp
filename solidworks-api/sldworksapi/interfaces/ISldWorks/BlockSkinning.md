---
type: method
interface: ISldWorks
member: BlockSkinning
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, documents, ui]
---

# ISldWorks.BlockSkinning

Blocks skinning a window, which prevents a window from looking like a SOLIDWORKS window.

## Signature

```csharp
System.Boolean BlockSkinning()
```

## Return Value

True if successful, false if not

## Remarks

You must call ISldWorks::ResumeSkinning after creating your unskinned window so that new windows created by SOLIDWORKS and other add-ins are displayed as intended.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
