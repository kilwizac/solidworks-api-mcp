---
type: method
interface: ISldWorks
member: SetAddinCallbackInfo
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.SetAddinCallbackInfo

Obsolete. Superseded by ISldWorks::SetAddinCallbackInfo2.

## Signature

```csharp
System.Boolean SetAddinCallbackInfo(System.Int32 ModuleHandle, System.Object AddinCallbacks, System.Int32 Cookie)
```

## Parameters

- `ModuleHandle` (System.Int32): Instance handle of the add-in
- `AddinCallbacks` (System.Object): Object that includes the add-in callback methods
- `Cookie` (System.Int32): Add-in ID; this is the same Cookie you specified in ISwAddin::ConnectToSW

## Return Value

True if the add-in callback commands are set, false if if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Example on the help page of ISldWorks.SetAddinCallbackInfo](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~SetAddinCallbackInfo.html)

## See Also

- `ISldWorks.AddCallback`
- `ISldWorks.CallBack`
- `ISldWorks.RemoveCallback`
