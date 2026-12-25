---
type: event
interface: DPartDocEvents_RenamedDocumentNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [parts]
---

# DPartDocEvents_RenamedDocumentNotifyEventHandler

Fired when saving a document in which a renamed part file is referenced by other documents.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RenamedDocumentNotifyEventHandler(ref System.Object RenamedDocumentInterface)
```

## Parameters

- `RenamedDocumentInterface` (System.Object): RenamedDocumentReferences object

## Remarks

If developing a C++ application, use swPartRenamedDocumentNotify to register for this notification.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
