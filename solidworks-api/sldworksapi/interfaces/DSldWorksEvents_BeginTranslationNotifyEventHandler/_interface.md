---
type: event
interface: DSldWorksEvents_BeginTranslationNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP3
categories: [documents]
---

# DSldWorksEvents_BeginTranslationNotifyEventHandler

Notifies the user program when the SOLIDWORKS application starts to import a file.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_BeginTranslationNotifyEventHandler(System.String FileName, System.Int32 Options)
```

## Parameters

- `FileName` (System.String): Name of imported file
- `Options` (System.Int32): Option as defined in swTranslationNotifyOptions_e

## Remarks

If developing a C++ application, use swAppBeginTranslationNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP3, Revision Number 10.3
