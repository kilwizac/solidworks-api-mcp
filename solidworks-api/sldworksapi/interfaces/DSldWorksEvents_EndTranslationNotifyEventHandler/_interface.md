---
type: event
interface: DSldWorksEvents_EndTranslationNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP3
categories: [documents]
---

# DSldWorksEvents_EndTranslationNotifyEventHandler

Notifies the user program when the SOLIDWORKS application is finished importing a file.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_EndTranslationNotifyEventHandler(System.String FileName, System.Int32 Options)
```

## Parameters

- `FileName` (System.String): Name of imported file
- `Options` (System.Int32): Option as defined in swTranslationNotifyOptions_e

## Remarks

This event occurs after automatic healing if it is enabled. To enable automatic healing, set swImportAutoRunImportDiagnosticsPersist and swImportAutoRunImportDiagnostics to True. See swUserPreferenceToggle_e, Import for details about these two enumerators.

If developing a C++ application, use swAppEndTranslationNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP3, Revision Number 10.3
