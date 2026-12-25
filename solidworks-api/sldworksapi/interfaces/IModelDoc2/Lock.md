---
type: method
interface: IModelDoc2
member: Lock
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.Lock

Blocks the modifying commands in the user interface, effectively locking the application.

## Signature

```csharp
void Lock()
```

## Remarks

This method also changes the status bar to display Processing. Use this method with IModelDoc2::UnLock.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
