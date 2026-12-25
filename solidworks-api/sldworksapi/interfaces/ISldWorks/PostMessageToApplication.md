---
type: method
interface: ISldWorks
member: PostMessageToApplication
returns: void
docset: sldworksapi
deprecated: true
since_version: 2010 SP1
categories: [core, documents, ui]
---

# ISldWorks.PostMessageToApplication

Obsolete. Superseded by ISldWorks::PostMessageToApplicationx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Posts a message to the application that invoked this method.

## Signature

```csharp
void PostMessageToApplication(System.Int32 Cookie, System.Int32 UserData)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW
- `UserData` (System.Int32): Additional message-specific information defined by the application

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## Examples

Contact SOLIDWORKS API Support to obtain either the 32-bit or 64-bit version of C++ 32-bit and 64-bit Add-ins Post Messages After Every Selection.

## See Also

- `ISldWorks.AddCallback`
