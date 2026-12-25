---
type: method
interface: IModelDocExtension
member: ShowMessageBar
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, ui]
---

# IModelDocExtension.ShowMessageBar

Shows the specified message bar in this document's window.

## Signature

```csharp
System.Int32 ShowMessageBar(System.Object Definition, System.Object Handler)
```

## Parameters

- `Definition` (System.Object): IMessageBarDefinition
- `Handler` (System.Object): IMessageBarHandler

## Return Value

Result code as defined by swShowMessageBarResult_e

## Remarks

This method is called by an add-in to display the specified message bar in this document's window.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IMessageBarHandler examples.
