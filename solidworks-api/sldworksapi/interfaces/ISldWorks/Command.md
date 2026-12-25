---
type: method
interface: ISldWorks
member: Command
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.Command

Opens the specified dialog or file.

## Signature

```csharp
System.Object Command(System.Int32 Command, System.Object Args)
```

## Parameters

- `Command` (System.Int32): Command as defined by swCommand_e
- `Args` (System.Object): See Remarks

## Remarks

| If command specified is... | Then pass... |
|---|---|
| swOpenHTMLHelp | Path and filename for the compiled HTML file (has .chm filename extension) |
| swFileOpen; swFileNew; swOpenRecentFile | Empty VARIANT; for example:  VARIANT args;  V_VT(&args) = VT_EMPTY;  // Call Command API and open the File, Open dialog;  swApp->Command(0, args, &retval); |

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
