---
type: event
interface: DSldWorksEvents_NonNativeFileOpenNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [file-io]
---

# DSldWorksEvents_NonNativeFileOpenNotifyEventHandler

Fired when non-native SOLIDWORKS files are opened.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_NonNativeFileOpenNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the opened file

## Remarks

This event occurs after automatic healing if it is enabled. To enable automatic healing, set swImportAutoRunImportDiagnosticsPersist and swImportAutoRunImportDiagnostics to True. See swUserPreferenceToggle_e, Import for details about these two enumerators.

The file types handled include files with these extensions: .dxf, .dwg, .igs, .sat, .step, .vda, .wrl, and .dll.

On receiving this event, you can call ISldWorks::ActiveDoc or ISldWorks::IActiveDoc2 to get the active IModelDoc2 pointer.

In an environment when multiple applications are simultaneously loaded and have access to the SOLIDWORKS application through its APIs, exercise caution when this notification is processed. The active IModelDoc2 may not be the one that corresponds to the FileName argument. For example, this can occur when one of the translator DLL's receives this event and picks up the non-native file and generates a new SOLIDWORKS document. This could happen prior to your application receiving this event.

If developing a C++ application, use swAppNonNativeFileOpenNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
